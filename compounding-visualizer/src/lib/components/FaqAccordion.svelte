<section class="faq-container">
  <details>
    <summary>What's the best way to save money?</summary>
    <p>Regularity, low cost.</p>
  </details>
  <details>
    <summary>Should I get a financial advisor?</summary>
    <p>Should you ask a barber if you need a haircut?</p>
    <p>If you plan to keep it simple, don't.</p>
  </details>
  <details>
    <summary>Where can I read more about it?</summary>
    <p>Boggle book. Investopedia. </p>
  </details>
</section>

<style>
  .faq-container {
    display: flex;
    flex-direction: column;
    gap: var(--space-8px);
    margin-block-start: var(--space-16-24px);
    margin-block-end: var(--space-48px);
  }

  details {
    background-color: var(--clr-bg-raised);
    padding: var(--space-12px) var(--space-8-12px);
    border: 0.5px solid var(--clr-stroke-weak);
    border-radius: var(--radius-8px);
  }

  summary { 
    /* list-style: none; */
  }
  summary::marker {
    color: var(--clr-primary);
  }

</style>