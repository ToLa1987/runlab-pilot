// Run locally by authorized administrator. Never deploy a service key to the PWA.
import {randomBytes} from 'node:crypto';
export function generateCode(){return 'fl-'+randomBytes(12).toString('hex')+':'+randomBytes(24).toString('base64url')}
if(process.argv[1] && import.meta.url===new URL('file://'+process.argv[1]).href){const code=generateCode();console.log('Zugangscode (vertraulich): '+code);console.log('Auth-Kennung: '+code.split(':')[0]+'@runlab.invalid');console.log('Passwort: '+code.split(':')[1]);}
