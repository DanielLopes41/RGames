import { ListingAttachmentRepository } from '../listing-attachment-repository'
import { ListingAttachment } from '@/domain/marketplace/enterprise/entities/listing-attachment'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { prisma } from '@/infra/prisma/prisma'

export class PrismaListingAttachmentRepository
implements ListingAttachmentRepository
{
  async delete(attachmentId: UniqueEntityID): Promise<void> {
    await prisma.listingAttachment.delete({
      where: { id: attachmentId.toString() },
    })
  }

  async findManyByListingId(listingId: UniqueEntityID) {
    const data = await prisma.listingAttachment.findMany({
      where: { listingId: listingId.toString() },
    })
    return data.map((item) =>
      ListingAttachment.create(
        {
          url: item.url,
          listingId: item.listingId
            ? new UniqueEntityID(item.listingId)
            : undefined,
          userId: new UniqueEntityID(item.userId),
        },
        new UniqueEntityID(item.id),
      ),
    )
  }

  async findManyByIds(ids: UniqueEntityID[]): Promise<ListingAttachment[]> {
    const data = await Promise.all(
      ids.map((id) =>
        prisma.listingAttachment.findUnique({
          where: { id: id.toString() },
        }),
      ),
    )
    return data
      .filter(
        (
          item,
        ): item is {
          id: string
          listingId: string | null
          userId: string
          url: string
        } => !!item,
      )
      .map((item) =>
        ListingAttachment.create(
          {
            url: item.url,
            listingId: item.listingId
              ? new UniqueEntityID(item.listingId)
              : undefined,
            userId: new UniqueEntityID(item.userId),
          },
          new UniqueEntityID(item.id),
        ),
      )
  }

  async create(
    listingAttachment: ListingAttachment,
  ): Promise<ListingAttachment> {
    const attachment = await prisma.listingAttachment.create({
      data: {
        id: listingAttachment.id.toString(),
        url: listingAttachment.url,
        listingId: listingAttachment.listingId?.toString(),
        userId: listingAttachment.userId.toString(),
      },
    })
    return ListingAttachment.create(
      {
        url: attachment.url,
        listingId: attachment.listingId
          ? new UniqueEntityID(attachment.listingId)
          : undefined,
        userId: new UniqueEntityID(attachment.userId),
      },
      new UniqueEntityID(attachment.id),
    )
  }

  async update(listingAttachment: ListingAttachment) {
    await prisma.listingAttachment.update({
      where: { id: listingAttachment.id.toString() },
      data: {
        listingId: listingAttachment.listingId?.toString(),
        userId: listingAttachment.userId.toString(),
        url: listingAttachment.url,
      },
    })
  }
}
