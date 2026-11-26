// The homepage's project list, with a read-only map of where each tile sits.
// Positions are edited with the sliders in each case study entry.
import { useEffect, useState } from 'react';
import { Box, Card, Stack, Text } from '@sanity/ui';
import { useClient, useFormValue, type ArrayOfObjectsInputProps } from 'sanity';

type Tile = {
  _id: string;
  client?: string;
  status?: string;
  orientation?: string;
  x?: number;
  y?: number;
  size?: number;
  url?: string;
};

export function MatrixPreview(props: ArrayOfObjectsInputProps) {
  const client = useClient({ apiVersion: '2025-01-01' });
  const refs = ((props.value ?? []) as { _ref?: string }[]).map((r) => r._ref).filter(Boolean) as string[];
  const labels = (useFormValue(['labels']) ?? {}) as Record<string, string | undefined>;
  const [tiles, setTiles] = useState<Tile[]>([]);
  const key = refs.join(',');

  useEffect(() => {
    let alive = true;
    // Every case study that shows on the homepage, in the same order the site uses:
    // the ones in this list first, in list order, then the rest by date created.
    client
      .fetch<(Tile & { show?: boolean; created?: string })[]>(
        `*[_type == "project"] | order(_createdAt asc){ _id, client, status, orientation, x, y, size, "show": showOnHomepage, "created": _createdAt, "url": tileImage.asset->url }`,
      )
      .then((docs) => {
        if (!alive) return;
        // Prefer the draft, so the map shows unpublished slider moves too.
        const byId = new Map<string, Tile & { show?: boolean }>();
        docs.forEach((d) => {
          const id = d._id.replace(/^drafts\./, '');
          if (!byId.has(id) || d._id.startsWith('drafts.')) byId.set(id, { ...d, _id: id });
        });
        const rank = (id: string) => (refs.indexOf(id) === -1 ? refs.length : refs.indexOf(id));
        const list = [...byId.values()]
          .filter((t) => t.show !== false)
          .map((t, i) => ({ t, i }))
          .sort((a, b) => rank(a.t._id) - rank(b.t._id) || a.i - b.i)
          .map(({ t }) => t);
        setTiles(list);
      });
    return () => {
      alive = false;
    };
  }, [key, client]);

  const label = (s: string, style: React.CSSProperties) => (
    <span
      style={{
        position: 'absolute',
        transform: 'translate(-50%, -50%)',
        fontSize: 12,
        background: '#FFFFFF',
        padding: '2px 5px',
        ...style,
      }}>
      {s}
    </span>
  );

  return (
    <Stack space={4}>
      <Card border radius={2} overflow="hidden">
        <Box
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '1400 / 850',
            backgroundColor: '#FFFFFF',
            backgroundImage:
              'linear-gradient(#EFEFEF 1px, transparent 1px), linear-gradient(90deg, #EFEFEF 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}>
          <div style={{ position: 'absolute', left: '50%', top: '5%', bottom: '5%', width: 1, background: '#C4C4C4' }} />
          <div style={{ position: 'absolute', top: '50%', left: '17%', right: '17%', height: 1, background: '#C4C4C4' }} />
          {label(labels.top || 'Commercial', { left: '50%', top: '2.5%' })}
          {label(labels.bottom || 'Niche', { left: '50%', top: '97.5%' })}
          {label(labels.left || 'Branding', { left: '11.8%', top: '50%' })}
          {label(labels.right || 'Experiential', { left: '88.2%', top: '50%' })}
          {tiles.map((t, i) => (
            <div
              key={t._id}
              title={`${String(i + 1).padStart(2, '0')} · ${t.client ?? ''}`}
              style={{
                position: 'absolute',
                left: `${50 + (t.x ?? 0) / 2}%`,
                top: `${50 - (t.y ?? 0) / 2}%`,
                width: `${t.size ?? 12}%`,
                aspectRatio: t.orientation === 'vertical' ? '3 / 4' : '3 / 2',
                transform: 'translate(-50%, -50%)',
                zIndex: i + 2,
                background: t.url ? `center / cover no-repeat url(${t.url}?w=400)` : '#D9D9D5',
                boxShadow: '0 1px 2px rgba(0,0,0,.12)',
                fontSize: 10,
                padding: 4,
                color: '#555',
                fontFamily: 'ui-monospace, monospace',
              }}>
              {t.url ? '' : String(i + 1).padStart(2, '0')}
              {t.status === 'wip' && (
                <span
                  style={{
                    position: 'absolute',
                    right: 4,
                    top: 4,
                    background: '#111',
                    color: '#fff',
                    fontSize: 9,
                    padding: '1px 4px',
                    borderRadius: 3,
                  }}>
                  WIP
                </span>
              )}
            </div>
          ))}
        </Box>
      </Card>
      <Text size={1} muted>
        A preview of the homepage. To move a tile, open its case study and use the Horizontal, Vertical and Size
        sliders.
      </Text>
      {props.renderDefault(props)}
    </Stack>
  );
}
