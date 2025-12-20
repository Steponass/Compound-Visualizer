<section class="faq-container">
  <details>
    <summary>How do I start?</summary>
    <ol>
      <li>Open a brokerage account;</li>
      <li>Pick a fund that follows the biggest companies in the world. For example, <a
          href="https://www.google.com/finance/quote/VOO:NYSEARCA?hl=en&window=MAX"
          target="_blank"
          rel="noopener noreferrer">this one</a>;</li>
      <li>Buy piece of that fund regularly, good times or bad;</li>
      <li>Sit and do nothing!</li>
      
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
    <summary>Where can I learn more about it?</summary>
    <ul>
      <li>Do NOT look for advice on Tik Tok. It's 95% trash;</li>
      <li><a href="https://youtu.be/J_389UPEf68?si=hRI4GnHd90fcMW0C"
        target="_blank"
        rel="noopener noreferrer">This guy</a> is a professional and explains well;</li>
      <li><a href="https://youtu.be/Nv5CiRSCVxA?si=xfMkOu6bBtDdQNuO"
        target="_blank"
        rel="noopener noreferrer">This video</a> makes a simple case for total market index funds;</li>
      <li>
        <a
          href="https://www.goodreads.com/book/show/171127.The_Little_Book_of_Common_Sense_Investing"
          target="_blank"
          rel="noopener noreferrer">This book</a
        > is a classic.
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
    line-height: 1.75;
  }

  a {
    text-decoration: underline;
    &:hover {
      text-decoration: none;
    }
  }
</style>
