export abstract class WatchedList<T> {
  public currentItems: T[]
  private initial: T[]
  private new: T[]
  private removed: T[]

  constructor(
    initialItems?: T[],
    private readonly isEqual: (a: T, b: T) => boolean = (a, b) => a === b,
  ) {
    this.currentItems = initialItems || []
    this.initial = initialItems || []
    this.new = []
    this.removed = []
  }

  public getItems() {
    return this.currentItems
  }

  abstract compareItems(a: T, b: T): boolean

  public getNewItems() {
    return this.new
  }

  public getRemovedItems() {
    return this.removed
  }

  public initialItems() {
    return this.initial
  }

  public addItem(item: T) {
    this.currentItems.push(item)

    if (
      !this.initial.some((i) => this.isEqual(i, item)) &&
      !this.new.some((i) => this.isEqual(i, item))
    ) {
      this.new.push(item)
    }

    this.removed = this.removed.filter((i) => !this.isEqual(i, item))
  }

  public removeItem(item: T) {
    this.currentItems = this.currentItems.filter((i) => !this.isEqual(i, item))

    if (
      this.initial.some((i) => this.isEqual(i, item)) &&
      !this.removed.some((i) => this.isEqual(i, item))
    ) {
      this.removed.push(item)
    }

    this.new = this.new.filter((i) => !this.isEqual(i, item))
  }

  public update(items: T[]): void {
    this.currentItems = []

    this.new = []
    this.removed = []

    items.forEach((item) => this.addItem(item))

    this.initial.forEach((item) => {
      if (!items.some((i) => this.isEqual(i, item))) {
        this.removeItem(item)
      }
    })
  }
}
