<section class="faq-container">
  <details>
    <summary>What's the best way to save money?</summary>
    <ol>
      <li>Do it regularly.</li>
      <li>
        Invest in the entire market, not specific businesses. For example, <a
          href="https://www.google.com/finance/quote/VOO:NYSEARCA?hl=en&window=MAX"
          target="_blank"
          rel="noopener noreferrer">S&P500</a
        > covers 500 biggest stocks in the US.
      </li>
      <li>Low-cost. An S&P500 ETF shouldn't cost more than 0.20%.</li>
    </ol>
  </details>
  <details>
    <summary>Should I get a financial advisor?</summary>
    <ul>
      <li>
        Plan to keep it simple? Don't. Unless it's a relative who will help you
        for free.
      </li>
    </ul>
  </details>
  <details>
    <summary>Where can I read more about it?</summary>
    <ul>
      <li>
        <a
          href="https://www.goodreads.com/book/show/171127.The_Little_Book_of_Common_Sense_Investing"
          target="_blank"
          rel="noopener noreferrer">This is a classic</a
        >
      </li>
    </ul>
  </details>
</section>

<style>
  .faq-container {
    display: flex;
    flex-direction: column;
    gap: var(--space-8px);
    margin-block-start: var(--space-48-64px);
    margin-block-end: var(--space-48px);
    padding-inline: var(--space-12px);
  }

  details {
    background-color: var(--clr-bg-raised);
    padding: var(--space-12px) var(--space-8-12px);
    border: 0.5px solid var(--clr-stroke-weak);
    border-radius: var(--radius-8px);
    interpolate-size: allow-keywords;
    box-shadow: var(--shadow-elevation-1);
    &::details-content {
      overflow: hidden;
      height: 0;
      transition: height 0.3s, content-visibility 0.3s;  
      transition-behavior: allow-discrete;
    }
  }

  details[open]::details-content {
  height: auto;
}

  summary {
    padding-block: var(--space-4px);
    padding-inline: var(--space-8px);
  }

  summary::marker {
    color: var(--clr-primary);
    font-size: var(--fontsize-body);
  }

  ul,
  ol {
    margin-top: var(--space-12px);
    list-style-position: outside;
    padding-inline-start: var(--space-24px);
  }

  ol li {
    padding-inline-start: var(--space-8px);
  }

  ul li {
    list-style-type: "👉";
    padding-inline-start: var(--space-4px);
  }

  a {
    text-decoration: underline;
    &:hover {
      text-decoration: none;
    }
  }
</style>
