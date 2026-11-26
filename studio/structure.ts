import type { StructureResolver } from 'sanity/structure';
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list';

// One-of-a-kind documents, each opened directly.
export const SINGLETONS = ['homepage', 'about', 'contact', 'siteSettings'];

const single = (S: Parameters<StructureResolver>[0], id: string, title: string) =>
  S.listItem()
    .title(title)
    .id(id)
    .child(S.document().schemaType(id).documentId(id).title(title));

export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Content')
    .items([
      single(S, 'homepage', 'Homepage'),
      S.listItem()
        .title('Case studies')
        .id('case-studies')
        .child(S.documentTypeList('project').title('Case studies')),
      single(S, 'about', 'About me'),
      single(S, 'contact', 'Contact'),
      S.divider(),
      orderableDocumentListDeskItem({ type: 'roleOption', title: 'Roles', S, context }),
      single(S, 'siteSettings', 'Site settings'),
    ]);
