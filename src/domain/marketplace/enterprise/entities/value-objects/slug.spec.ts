import { expect, it } from 'vitest'
import { Slug } from './slug'
it('Should be able to create a new slug from text', () => {
  const slug = Slug.createFromText('Example listing title')

  expect(slug.value).toEqual('example-listing-title')
})
