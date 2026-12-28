import type {Language} from '../types';

type Preview = {shot:string;thumb?:string};
const english:Record<string,Preview>={
  linkten:{shot:'/projects/linkten-en.png',thumb:'/projects/linkten-en-small.png'},
};

export function localizedPreview(id:string,lang:Language,original:Preview,override?:Preview):Preview {
  if(lang==='tr')return original;
  const asset=override||english[id];
  return asset?.shot?asset:original;
}
