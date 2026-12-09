import Link from "next/link";
import { ChevronDown, MessageCircleQuestion, ArrowRight } from "lucide-react";

// Renders a blog post's FAQ block (see extractFaqSection) as an accordion.
// Native <details>/<summary> keeps every answer in the server HTML for search
// engines and works without JavaScript.
export function BlogFaq({ faq }) {
  if (!faq?.items?.length) return null;

  return (
    <section className="blog-faq not-prose" aria-label="Frequently asked questions">
      <div className="blog-faq-header">
        <span className="blog-faq-eyebrow">
          <MessageCircleQuestion className="h-4 w-4" aria-hidden="true" />
          {faq.items.length} questions answered
        </span>
        <h2
          className="blog-faq-title"
          dangerouslySetInnerHTML={{ __html: faq.headingHtml }}
        />
        {faq.introHtml ? (
          <div
            className="blog-faq-intro"
            dangerouslySetInnerHTML={{ __html: faq.introHtml }}
          />
        ) : (
          <p className="blog-faq-intro">
            Quick answers to the questions students ask us most about this topic.
          </p>
        )}
      </div>

      <div className="blog-faq-list">
        {faq.items.map((item, index) => (
          <details key={index} className="blog-faq-item group" open={index === 0}>
            <summary className="blog-faq-summary">
              <span className="blog-faq-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {/* Opt out of HeadingStyleManager's word animation: it leaves
                  collapsed questions half-faded. */}
              <h3
                className="blog-faq-question"
                data-heading-style="off"
                dangerouslySetInnerHTML={{ __html: item.question }}
              />
              <span className="blog-faq-chevron" aria-hidden="true">
                <ChevronDown className="h-4 w-4" />
              </span>
            </summary>
            <div
              className="blog-faq-answer"
              dangerouslySetInnerHTML={{ __html: item.answer }}
            />
          </details>
        ))}
      </div>

      <div className="blog-faq-footer">
        <p>
          <strong>Still have a question?</strong> Our admissions team can help.
        </p>
        <Link href="/contact-us" className="blog-faq-cta">
          Talk to admissions
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
