export function pageLinks(archive:boolean){
  const base='https://ardakaratas.com.tr';
  return {tr:base+(archive?'/paylasimlar':'/'),en:base+(archive?'/en/paylasimlar/':'/en/')};
}
export function englishMeta(archive:boolean){
  return {
    title:archive?'My finds · Arda Karataş':'Arda Karataş',
    description:archive?'Apps I share on X and projects I build.':'I make apps for my own everyday use. You might find them useful too.',
    alt:archive?'A yellow folder filled with app icons':'Arda Karataş’s desk with two monitors',
  };
}
