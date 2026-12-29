import type { CSSProperties } from 'react';
import type { PresetId } from '@/lib/presets';
import { Plate } from './Plate';

/** A live halftone plate with a project's name in plain type at its foot. */
export function NamePlate({ preset, name, id, label }: { preset: PresetId; name: string; id: string; label: string }) {
  return (
    <Plate
      preset={preset}
      className="plate-project"
      label={label}
      overlay={
        <div className="name-over" style={{ '--len': name.length } as CSSProperties}>
          <h3 id={id} className="plate-name">{name}</h3>
        </div>
      }
    />
  );
}
