import './HeroPortraitMarks.css';
import HeroOriginIcons from './HeroOriginIcons';
import {blessingIcon} from './blessing-icons';
import {memo,useEffect,useRef} from 'react';
import {useDefinitions,definitionIcon,baseTypes} from './catalog';
import {portraitUrl,assetUrl} from './static-data';
export type PortraitHero={id?:string;name?:string;title?:string;debut_version?:string|null;release_date?:string|null;game_origins?:number[]|null;color:string;heroic_grail?:boolean;category?:string;blessing?:string|null;weapon_type?:string|null;move_type?:string|null};
export default memo(function HeroPortraitMarks({hero}:{hero:PortraitHero}){
 const marker=useRef<HTMLSpanElement>(null);useEffect(()=>{const interactive=marker.current?.closest<HTMLElement>('button,a');const parent=interactive&&interactive.querySelectorAll('.portrait-marks').length===1?interactive:marker.current?.parentElement;if(!parent||!hero.id||parent.closest('#hero-hover-preview'))return;parent.dataset.heroPreviewId=hero.id;return()=>{if(parent.dataset.heroPreviewId===hero.id)delete parent.dataset.heroPreviewId}},[hero.id]);
 const definitions=useDefinitions();
 const type=hero.heroic_grail?'Heroic Grails':hero.category||'';const hasType=!['','General','Special'].includes(type);
 const icon=hasType&&!hero.heroic_grail?definitionIcon(definitions,'hero_type',type):'';
 const typeIcon=icon&&!['Legendary','Mythic','Chosen Hero'].includes(type)?(icon.startsWith('mods-icons/')?portraitUrl(icon):assetUrl(icon)):hero.heroic_grail?assetUrl('hero-types/heroic-grails.webp'):['Legendary','Mythic','Chosen Hero'].includes(type)?(hero.blessing?blessingIcon(type,hero.blessing,hero):null):hasType&&baseTypes.includes(type)?assetUrl('hero-types/'+type.toLowerCase()+'.webp'):null;
 const color=['red','blue','green','colorless'].includes(hero.color.toLowerCase())?hero.color.toLowerCase():'colorless';
 return <span ref={marker} className="portrait-marks" data-paired={String(['Duo','Harmonized'].includes(type))} aria-hidden="true"><span className={'hero-portrait-frame frame-'+color} data-frame-color={color}/>{hero.weapon_type&&<img className="portrait-mark weapon-mark" src={assetUrl('weapon-types/'+hero.color.toLowerCase()+'-'+hero.weapon_type.toLowerCase()+'.webp')} alt="" title={hero.color+' '+hero.weapon_type}/>} {typeIcon&&<img className={'portrait-mark type-mark'+(['Duo','Harmonized'].includes(type)?' paired-type-mark':'')} src={typeIcon} alt="" title={type+(hero.blessing?' · '+hero.blessing:'')}/>} {hero.move_type&&<img className="portrait-mark move-mark" src={assetUrl('move-types/'+hero.move_type.toLowerCase()+'.webp')} alt="" title={hero.move_type}/>}{hero.name&&hero.title&&<HeroOriginIcons hero={{id:hero.id,name:hero.name,title:hero.title,game_origins:hero.game_origins}}/>}</span>;
});
