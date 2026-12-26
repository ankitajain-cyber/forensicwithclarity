/**
 * Interactive figures. `note` and `after` say where a figure goes: at the end of the
 * section with that heading, or before the first heading when `after` is empty.
 * `instead` names a drawing in the note that the figure replaces on screen. Print keeps the drawing.
 */
export type Fig = { id: string; note: string; after: string; title: string; text: string; instead?: string };
const med = 'forensic-medicine/', bio = 'forensic-biology/', cam = 'cctv-and-video-forensics/', lip = 'lip-prints/';
export const FIGS: Fig[] = [
  { id: 'scene-order', note: `${med}introduction`, after: 'conduct-of-the-scene-examination', title: 'Put the examination in order', text: 'Select the steps in the sequence you would carry them out.' },
  { id: 'inquest', note: `${med}inquest-and-dying-declaration`, after: 'medical-examiners-system', title: 'Who holds the inquest?', text: 'Assign each death to the authority that would inquire into it.' },
  { id: 'terms', note: `${med}death`, after: 'cause-mode-manner-and-mechanism', title: 'Cause, mode, manner or mechanism', text: 'Classify each entry as it might appear in a medico-legal opinion.' },
  { id: 'eye', note: `${med}signs-of-death`, after: 'early-changes-in-the-eyes', title: 'The eye after death', text: 'Set whether the lids stayed open, then move through the first hours.' },
  { id: 'cooling', note: `${med}algor-mortis`, after: 'estimating-time-since-death', title: 'Time since death from temperature', text: 'Set the rectal reading. The band shows the interval at 0.4 to 0.7 °C per hour.' },
  { id: 'livor', note: `${med}livor-mortis`, after: 'medico-legal-significance', title: 'Was the body moved?', text: 'Choose how the body lay, when it was moved, and read the staining that results.' },
  { id: 'atp', note: `${med}rigor-mortis`, after: 'mechanism', title: 'Why the muscle locks', text: 'Lower the ATP and watch the cross-bridges.' },
  { id: 'rigor', note: `${med}rigor-mortis`, after: 'order-of-appearance', title: 'Test the joints', text: 'Set the hours since death, then select a joint and try to bend it.' },
  { id: 'casper', note: `${med}decomposition`, after: 'caspers-dictum', title: 'Air, water and earth', text: 'Compare how far decomposition has gone in each medium.' },
  { id: 'late', note: `${med}late-changes`, after: '', title: 'Which late change is favoured?', text: 'Set the conditions in which the body lies.' },
  { id: 'centrifuge', note: `${bio}blood-and-its-components`, after: 'composition', title: 'Separate a sample', text: 'Spin the tube, then select a layer.' },
  { id: 'smear', note: `${bio}blood-and-its-components`, after: 'white-blood-cells-leukocytes', title: 'Read the smear', text: 'Find the cell that matches the description.' },
  { id: 'chains', note: `${bio}haemoglobin`, after: 'forms-by-stage-of-development', title: 'Which chains, at which age?', text: 'Move from the embryo to the first birthday.' },
  { id: 'chain', note: `${cam}cctv-basics`, after: 'the-path-of-the-signal', title: 'Where can the evidence be lost?', text: 'Introduce a fault at any stage and see what reaches the examiner.', instead: 'cctv-chain' },
  { id: 'view', note: `${cam}camera-types`, after: 'classification-by-housing-and-function', title: 'What does the camera cover?', text: 'Choose a camera and turn it. Shaded floor is recorded.' },
  { id: 'wiring', note: `${cam}dvr-nvr-and-cables`, after: 'cables', title: 'Connect the system', text: 'Choose the parts and the cables until a picture reaches the monitor.' },
  { id: 'storage', note: `${cam}storage-and-sensors`, after: 'storage-requirement', title: 'Has the footage been overwritten?', text: 'Describe the installation and the date of the incident.' },
  { id: 'topology', note: `${cam}vms-and-networks`, after: 'network-topology', title: 'Cut a link', text: 'Choose a layout and select any link, or the switch, to break it.' },
  { id: 'offset', note: `${cam}acquisition-and-custody`, after: 'correcting-the-system-clock', title: 'Correct the clock', text: 'Enter the readings taken at the recorder and the time shown in the footage.' },
  { id: 'hash', note: `${cam}hashing-and-authentication`, after: 'limits-of-hashing', title: 'Alter one pixel', text: 'Select any pixel in the copy. Both digests are calculated live with SHA-256.' },
  { id: 'enhance', note: `${cam}video-enhancement`, after: 'techniques', title: 'Recover the plate', text: 'Work on the copy. The original stays beside it for comparison.' },
  { id: 'certificate', note: `${cam}cctv-in-court`, after: 'the-section-63-certificate', title: 'Is the certificate complete?', text: 'Mark what is ready before the footage is submitted.' },
  { id: 'synopsis', note: `${cam}video-analytics`, after: 'video-synopsis', title: 'Ten hours in one minute', text: 'Compress the recording and watch separate events share the frame.' },
  { id: 'detect', note: `${cam}detection`, after: 'motion-detection', title: 'Tune a motion detector', text: 'The boxes come from live background subtraction on this scene.' },
  { id: 'plate', note: `${cam}number-plates-and-faces`, after: 'number-plate-recognition', title: 'When does a plate become readable?', text: 'Move the vehicle closer and reduce the blur.' },
  { id: 'faces', note: `${cam}number-plates-and-faces`, after: 'sources-of-error-in-face-recognition', title: 'Set the match threshold', text: 'Every threshold trades one kind of error for the other.' },
  { id: 'track', note: `${cam}tracking-and-surveillance`, after: 'forms-of-tracking', title: 'Follow the person', text: 'Steer the PTZ camera and keep the walking figure in frame.' },
  { id: 'lip-map', note: `${lip}anatomy-of-the-lips`, after: 'external-landmarks', title: 'Name the landmark', text: 'Select the structure on the drawing that matches the description.' },
  { id: 'lip-history', note: `${lip}history-of-cheiloscopy`, after: 'development-of-the-subject', title: 'Place it on the scale', text: 'Match each contribution to its year.' },
  { id: 'santos', note: `${lip}classification-of-lip-prints`, after: 'santos', title: 'Draw a groove', text: 'Draw one line on the lip. It is measured and placed in one of the four types.' },
  { id: 'lip-groove', note: `${lip}classification-of-lip-prints`, after: 'suzuki-and-tsuchihashi', title: 'Which type is it?', text: 'Classify the groove shown in black.' },
  { id: 'lip-chart', note: `${lip}classification-of-lip-prints`, after: 'reliability', title: 'Record a whole print', text: 'Assign the predominant type to each of the six areas.' },
  { id: 'lip-forms', note: `${lip}lip-prints-at-the-scene`, after: 'forms-of-lip-print', title: 'What form would you expect?', text: 'Consider how each object met the lips.' },
  { id: 'lip-develop', note: `${lip}developing-lip-prints`, after: 'choosing-a-method', title: 'Develop the print', text: 'A latent print lies on this surface. Choose a method, then brush over it.' },
  { id: 'lip-features', note: `${lip}comparison-and-court`, after: 'individual-features', title: 'Find the feature', text: 'Select the symbol that matches the name.' },
  { id: 'lip-overlay', note: `${lip}comparison-and-court`, after: 'comparing-two-prints', title: 'Whose lips touched the glass?', text: 'Align each reference print with the questioned print before you decide.' },
];
