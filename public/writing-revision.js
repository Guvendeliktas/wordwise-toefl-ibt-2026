import {writingWordCount} from './writing-text.js';

// Bounded word alignment; only the revised text is displayed here. Removed text
// remains available in the original and the individual correction cards.
export function highlightWritingRevision(original,revised,esc){
 const a=original.match(/\S+/g)||[],matches=[...revised.matchAll(/\S+/g)],b=matches.map(m=>m[0]);
 if(a.length>1200||b.length>1200)return esc(revised);
 const width=b.length+1,table=new Uint16Array((a.length+1)*width);
 for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)table[i*width+j]=a[i]===b[j]?1+table[(i+1)*width+j+1]:Math.max(table[(i+1)*width+j],table[i*width+j+1]);
 const retained=new Set();let i=0,j=0;
 while(i<a.length&&j<b.length){if(a[i]===b[j]){retained.add(j);i++;j++;}else if(table[(i+1)*width+j]>=table[i*width+j+1])i++;else j++;}
 let html='',cursor=0;
 for(let k=0;k<matches.length;k++){const m=matches[k];html+=esc(revised.slice(cursor,m.index))+(retained.has(k)?esc(m[0]):'<mark class="revision-change">'+esc(m[0])+'</mark>');cursor=m.index+m[0].length;}
 return html+esc(revised.slice(cursor));
}
export function writingRevisionPanel(result,original,esc){
 if(result.coachingVersion!=='personal-revision-v1')return '';
 return '<section class="writing-personal-revision"><h3>Senin cümlelerinle: 5 bandını hedefleyen düzenleme</h3><p>Fikirlerin ve cümlelerin mümkün olduğunca korunur; değişen veya eklenen sözcükler vurgulanır. Bu, gönderdiğin yanıtın puanı değildir ve resmî 5 puan garantisi vermez. '+writingWordCount(result.revisedAnswer)+' kelime.</p><div class="submitted-writing" lang="en">'+highlightWritingRevision(original,result.revisedAnswer,esc)+'</div>'+((result.revisionNotes||[]).length?'<h4>5 bandına yaklaşmak için neler değişti?</h4><ul>'+result.revisionNotes.map(n=>'<li>'+esc(n)+'</li>').join('')+'</ul>':'')+'</section>';
}
