import { Item, GildedRose } from "@/gilded-rose"

describe("Gilded Rose", () => {
  it("Quality degrades twice as fast once the sell date has passed", () => {
    const gildedRose = new GildedRose([new Item("foo", 0, 0)])
    gildedRose.updateQuality()
    const items = gildedRose.updateQuality()
    expect(items[0].sellIn).toBe(-2)
  })

  it("Quality of an item cannot be negative", () => {
    const gildedRose = new GildedRose([new Item("foo", 0, 0)])
    gildedRose.updateQuality()
    const items = gildedRose.updateQuality()
    expect(items[0].quality).toBe(0)
  })

  it("Aged Brie increases in quality as it ages", () => {
    const gildedRose = new GildedRose([new Item("Aged Brie", 10, 10)])
    gildedRose.updateQuality()
    const items = gildedRose.updateQuality()
    expect(items[0].sellIn).toBe(8)
    expect(items[0].quality).toBe(12)
  })

  it("Quality of an item cannot be over 50", () => {
    const gildedRose = new GildedRose([new Item("Aged Brie", 10, 50)])
    gildedRose.updateQuality()
    const items = gildedRose.updateQuality()
    expect(items[0].sellIn).toBe(8)
    expect(items[0].quality).toBe(50)
  })

  it("Sulfuras, Hand of Ragnaros cannot be sold or decrease in quality", () => {
    const gildedRose = new GildedRose([new Item("Sulfuras, Hand of Ragnaros", 0, 10)])
    gildedRose.updateQuality()
    gildedRose.updateQuality()
    const items = gildedRose.updateQuality()
    expect(items[0].sellIn).toBe(0)
    expect(items[0].quality).toBe(10)
  })

  describe("As Backstage passes sell date approaches", () => {
    it("its quality increases", () => {
      const gildedRose = new GildedRose([
        new Item("Backstage passes to a TAFKAL80ETC concert", 20, 10),
      ])
      gildedRose.updateQuality()
      gildedRose.updateQuality()
      const items = gildedRose.updateQuality()
      expect(items[0].sellIn).toBe(17)
      expect(items[0].quality).toBe(13)
    })
    it("its quality increases by 2, when there are 10 days or less left", () => {
      const gildedRose = new GildedRose([
        new Item("Backstage passes to a TAFKAL80ETC concert", 10, 10),
      ])
      gildedRose.updateQuality()
      gildedRose.updateQuality()
      const items = gildedRose.updateQuality()
      expect(items[0].sellIn).toBe(7)
      expect(items[0].quality).toBe(16)
    })
    it("its quality increases by 3, when there are 5 days or less left", () => {
      const gildedRose = new GildedRose([
        new Item("Backstage passes to a TAFKAL80ETC concert", 5, 10),
      ])
      gildedRose.updateQuality()
      gildedRose.updateQuality()
      const items = gildedRose.updateQuality()
      expect(items[0].sellIn).toBe(2)
      expect(items[0].quality).toBe(19)
    })
  })

  it("Backstage passes quality drops to 0 after sell date", () => {
    const gildedRose = new GildedRose([
      new Item("Backstage passes to a TAFKAL80ETC concert", 1, 10),
    ])
    gildedRose.updateQuality()
    const items = gildedRose.updateQuality()
    expect(items[0].sellIn).toBe(-1)
    expect(items[0].quality).toBe(0)
  })

  it("Conjured item decreases twice as fast in quality", () => {
    const gildedRose = new GildedRose([new Item("Conjured", 10, 10)])
    const items = gildedRose.updateQuality()
    expect(items[0].sellIn).toBe(9)
    expect(items[0].quality).toBe(8)
  })
})
