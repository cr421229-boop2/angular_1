import { describe, expect, it } from 'vitest';
import { ItemMedio } from './medio.model';

describe('ItemMedio', () => {
  it('prueba las extensiones disponibles antes de marcar una foto como inexistente', () => {
    const foto = new ItemMedio('foto', 1, 1);

    expect(foto.ruta).toContain('foto-conferencia-1-01.jpg');

    foto.alFallar();
    expect(foto.estado()).toBe('cargando');
    expect(foto.ruta).toContain('foto-conferencia-1-01.jpeg');

    for (let i = 0; i < 3; i += 1) foto.alFallar();
    expect(foto.estado()).toBe('falta');
  });

  it('marca un video como listo al cargar correctamente', () => {
    const video = new ItemMedio('video', 2, 4);

    video.alCargar();

    expect(video.estado()).toBe('listo');
    expect(video.nombre).toBe('Video conferencia 2 (04)');
  });
});
