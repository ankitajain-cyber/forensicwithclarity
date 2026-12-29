import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['yes', 'It follows'], ['may', 'Possible, not proved'], ['no', 'It does not follow']], [
  ['The hash taken in court equals the hash taken at the scene. The file has not changed between the two.', 'yes', 'A change of a single bit would have given a different value.'],
  ['The hash values match. The scene was therefore photographed honestly.', 'no', 'A hash protects the file from the moment it is calculated. It says nothing about what was placed in front of the lens.'],
  ['EXIF gives the time as 21:14. The picture was taken at 21:14.', 'may', 'The entry is only as correct as the clock in the camera, and it can be edited.'],
  ['The picture came through a messaging service and has no EXIF. It has been tampered with.', 'no', 'Such services usually remove the metadata from every picture.'],
  ['One area is brighter in error level analysis. An object has been added there.', 'may', 'Edges, texture and repeated saving can produce the same effect. Other tests are needed.'],
  ['Error level analysis is even across the picture. The picture is genuine.', 'no', 'Resizing or saving again can remove the differences.'],
  ['The software entry names an editing program. That program has saved the file.', 'may', 'It is the usual explanation, but the entry can be written by hand. It also does not show what was changed.'],
  ['The hash of the working copy differs from that of the original. The two files are not identical.', 'yes', 'The files differ. The hash does not show where, or how much.'],
]);
