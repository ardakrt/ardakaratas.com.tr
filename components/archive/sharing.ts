export const platforms = {win:'Windows', mac:'macOS', linux:'Linux', web:'Web', android:'Android'};

// X stores the publication time in the bits above the low 22 of a post ID.
export function sharedAt(tweet?:string) {
  if (!tweet || !/^[1-9][0-9]{14,19}$/.test(tweet)) return 0;
  return Number(BigInt(tweet) >> 22n) + 1288834974657;
}

type Post = {tweet?:string; sharedAt:number};

export function newestFirst(a:Post,b:Post) {
  if (a.sharedAt!==b.sharedAt) return b.sharedAt-a.sharedAt;
  if (!a.sharedAt || a.tweet===b.tweet) return 0;
  // Only the low 22 bits can differ within one millisecond.
  return Number(BigInt(b.tweet)-BigInt(a.tweet));
}
