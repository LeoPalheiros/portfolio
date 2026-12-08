// Ordem, números romanos e âncoras das seções (usados no menu, no rodapé e no destaque da seção ativa).
export const SECTIONS = [
  { id: 'sobre', numeral: 'I', key: 'about' },
  { id: 'jornada', numeral: 'II', key: 'journey' },
  { id: 'arsenal', numeral: 'III', key: 'arsenal' },
  { id: 'cronicas', numeral: 'IV', key: 'projects' },
  { id: 'oficio', numeral: 'V', key: 'craft' },
  { id: 'contato', numeral: 'VI', key: 'contact' },
]

export const SECTION_IDS = ['topo', ...SECTIONS.map((s) => s.id)]
