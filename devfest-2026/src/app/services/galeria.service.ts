import { Injectable } from '@angular/core';
import { ItemMedio, TipoMedio } from '../models/medio.model';

@Injectable({ providedIn: 'root' })
export class GaleriaService {
  private readonly medios = new Map<string, ItemMedio[]>();

  /** Mínimo: 6 fotos por conferencia. */
  fotos(conferencia: number): ItemMedio[] {
    return this.crear('foto', conferencia, 6);
  }

  /** Mínimo: 4 videos por conferencia. */
  videos(conferencia: number): ItemMedio[] {
    return this.crear('video', conferencia, 4);
  }

  private crear(tipo: TipoMedio, conferencia: number, cantidad: number): ItemMedio[] {
    const clave = `${tipo}-${conferencia}`;
    if (!this.medios.has(clave)) {
      this.medios.set(
        clave,
        Array.from({ length: cantidad }, (_, i) => new ItemMedio(tipo, conferencia, i + 1)),
      );
    }
    return this.medios.get(clave)!;
  }
}
