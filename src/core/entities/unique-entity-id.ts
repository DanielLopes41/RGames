import { randomUUID } from 'node:crypto'

export class UniqueEntityID {
  private readonly value: string

  constructor(value?: string) {
    this.value = value ?? randomUUID()
  }

  toString() {
    return this.value
  }

  toValue() {
    return this.value
  }

  toJSON() {
    return this.value
  }

  equals(id?: UniqueEntityID): boolean {
    if (!id) return false
    return id.toValue() === this.value
  }
}
