// Pulls the "Frequently Asked Questions" block out of WordPress post HTML so it
// can be rendered as a designed accordion instead of plain headings.
//
// Expected CMS shape (used by nearly every post):
//   <h2>Frequently Asked Questions</h2>
//   <h3>1. Question?</h3> <p>Answer…</p>
//   <h3>2. Question?</h3> <p>Answer…</p>
// The section ends at the next <h2> or at the end of the content.
// Pure string parsing so it works during SSR as well as in the browser.

const FAQ_HEADING_REGEX =
  /<h([23])\b[^>]*>(?:(?!<\/h\1>)[\s\S])*?(?:frequently\s+asked\s+questions|\bfaqs?\b)(?:(?!<\/h\1>)[\s\S])*?<\/h\1>/gi;

const QUESTION_REGEX = /<h3\b[^>]*>([\s\S]*?)<\/h3>/gi;

const hasText = (html) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;|\s/g, "")
    .length > 0;

// Remove a leading "1." / "Q1." / "2)" from the question text while keeping any
// leading tags (the ez-toc anchor span and <strong>) intact.
const stripNumbering = (html) =>
  html.replace(/^((?:\s|<[^>]+>)*)(?:Q\s*\d*\s*[:.)-]|\d+\s*[.):-])\s*/i, "$1");

// Trailing &nbsp; runs are common in the CMS output.
const trimNbsp = (html) => html.replace(/(?:&nbsp;| |\s)+(?=(?:<\/[^>]+>)*\s*$)/g, "");

export function extractFaqSection(html) {
  if (!html) return null;

  const headings = [...html.matchAll(FAQ_HEADING_REGEX)];
  if (headings.length === 0) return null;
  const heading = headings[headings.length - 1];

  const start = heading.index;
  const bodyStart = start + heading[0].length;
  const nextH2 = html.slice(bodyStart).search(/<h2\b/i);
  const end = nextH2 === -1 ? html.length : bodyStart + nextH2;
  const body = html.slice(bodyStart, end);

  const questions = [...body.matchAll(QUESTION_REGEX)];
  const parsed =
    questions.length >= 2 ? parseHeadingItems(body, questions) : parseBoldParagraphItems(body);
  if (!parsed) return null;
  const { items, intro } = parsed;
  if (items.length < 2) return null;

  const headingInner = heading[0].replace(/^<h[23][^>]*>|<\/h[23]>$/gi, "");

  return {
    before: html.slice(0, start),
    after: html.slice(end),
    faq: {
      headingHtml: trimNbsp(headingInner),
      introHtml: hasText(intro) ? intro : "",
      items,
    },
  };
}

// <h3>Question</h3> followed by answer markup.
function parseHeadingItems(body, questions) {
  const items = questions
    .map((q, i) => {
      const answerStart = q.index + q[0].length;
      const answerEnd = i + 1 < questions.length ? questions[i + 1].index : body.length;
      return {
        question: trimNbsp(stripNumbering(q[1])),
        answer: body.slice(answerStart, answerEnd).trim(),
      };
    })
    .filter((item) => hasText(item.question) && hasText(item.answer));

  return { items, intro: body.slice(0, questions[0].index).trim() };
}

// Older posts: <p><strong>Q: Question?</strong><br>Answer</p>, or a bold-only
// paragraph followed by answer paragraphs.
function parseBoldParagraphItems(body) {
  const paragraphs = [...body.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)];
  if (paragraphs.length < 2) return null;

  const items = [];
  let intro = body.slice(0, paragraphs[0].index);

  for (const p of paragraphs) {
    const lead = p[1].match(/^\s*<strong>([\s\S]*?)<\/strong>([\s\S]*)$/i);
    const leadText = lead ? lead[1].replace(/<[^>]+>/g, "").trim() : "";
    const isQuestion = lead && (/\?\s*$/.test(leadText) || /^(?:Q\s*[:.]|\d+\s*[.)])/i.test(leadText));

    if (isQuestion) {
      const rest = lead[2]
        .replace(/^(?:\s|<strong>\s*(?:<br\s*\/?>)?\s*<\/strong>|<br\s*\/?>)+/i, "")
        .trim();
      items.push({
        question: trimNbsp(stripNumbering(lead[1])),
        answer: hasText(rest) ? `<p>${rest}</p>` : "",
      });
    } else if (items.length > 0) {
      items[items.length - 1].answer += p[0];
    } else {
      intro += p[0];
    }
  }

  return {
    items: items.filter((item) => hasText(item.question) && hasText(item.answer)),
    intro: intro.trim(),
  };
}
