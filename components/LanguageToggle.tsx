import {en} from '../lib/i18n'
export function LanguageToggle({hindi,set}:{hindi:boolean,set:(v:boolean)=>void}) {
  return <div className="languages">
    <button lang="en" aria-pressed={!hindi} onClick={()=>set(false)}>{en.english}</button>
    <button lang="hi" aria-pressed={hindi} onClick={()=>set(true)}>{en.hindi}</button>
  </div>
}
