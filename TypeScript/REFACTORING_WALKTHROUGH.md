## Refactoring Walkthrough

### Intro

I started by reading the Kata's requirements and writing tests inside @/test/vitest/gilded-rose.spec.ts,
to know if my code is meeting the expected behavior. My goal was to ensure behavioral correctness before making changes.

### Key Rules

The code needs to follow these rules:

- quality can never be negative
- quality can never be over 50
- quality degrades twice as fast when the 'sellIn' has passed
- quality of 'Conjured' degrades twice as fast
- quality of 'Aged Brie' increases with age
- quality of 'Backstage' increases by 2 when 'sellIn' >= 10
- quality of 'Backstage' increases by 3 when 'sellIn' >= 5
- quality of 'Backstage' drops to 0 after 'sellIn' < 0
- quality and 'sellIn' of 'Solfuras' cannot change

### Improvements

Improvements I see:

- repetitive object properties reference with 'this.items[i]'

Solutions I propose:

- assign 'this.items[i]' to a new variable 'item' at the beggining of the for loop, and
  use it to access and modify the inner object

### Additional Adjustments

- removed small nested conditionals where possible to slightly improve readability

### Final Thoughts

Having clear tests while refactoring is pure joy. Writing tests can feel less important,
but it can save someone from refactoring code that is already working (and accidentaly breaking it!)
