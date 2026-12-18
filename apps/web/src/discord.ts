import {DiscordSDK} from '@discord/embedded-app-sdk';
/** Establishes Activity context without OAuth. Save remains origin-local; no user data leaves the device. */
export async function localDiscordProfile(){const id=import.meta.env.VITE_DISCORD_CLIENT_ID;if(!id||!window.location.ancestorOrigins?.length)return null;try{const sdk=new DiscordSDK(id);await sdk.ready();return {id:'discord-local-slot',name:'Discord local save'}}catch{return null}}
