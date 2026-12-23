// Original review MP3 fingerprints; file 194 corresponds provisionally to printed track 156.
const CATALOG=[{"n":105,"file":"Audio 105.mp3","officialTrack":105,"page":65,"bytes":1146424,"seconds":71.645813,"sha256":"b54b03c1b18807c2cc8ad0e34dc4b858d79140a95546c6b3ee7f8fdd9dc95c7a"},{"n":194,"file":"Audio 194.mp3","officialTrack":156,"page":97,"bytes":2100937,"seconds":131.302875,"sha256":"2bdfd631e59a47996d3a93cc58fbab25cb96a2ca87af832d3c9caaf7d8c96f4b"}];
export const K7_TRACKS=Object.freeze(CATALOG.map(t=>Object.freeze({...t,id:"A1-K7-"+String(t.n).padStart(3,"0"),zipBytes:t.bytes,zipSha256:t.sha256,zipSeconds:t.seconds})));
export const K7_BYTES=K7_TRACKS.reduce((a,t)=>a+t.bytes,0);
