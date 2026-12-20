(() => {
 const c=window.siteContent, root=document.getElementById('site');
 document.title=c.title;
 function el(tag,text,parent){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(parent)parent.append(n);return n;}
 function section(title,cls){const s=el('section',undefined,root);if(cls)s.className=cls;el('h2',title,s);return s;}
 function links(s,items){for(const url of items){if(!/^https?:\/\//i.test(url))continue;const a=el('a',url,s);a.href=url;}}
 const header=el('header',undefined,root),img=el('img',undefined,header);img.src=c.logo;img.alt=c.brand;
 const b=section('', 'bookmark'),h=b.firstChild;el('span',c.bookmarkKey,h).className='red';h.append(' '+c.bookmarkText);
 const l=section(c.latestTitle);links(l,window.latestLinks);el('p',c.latestHint,l);
 links(section(c.releaseTitle),c.releaseLinks);
 const email=el('a',c.email,section(c.emailTitle));email.href='mailto:'+c.email;
 links(section(c.permanentTitle),c.permanentLinks);
 const n=section(c.noticeTitle,'notice');for(const t of c.notices)el('p','＊'+t,n);
 el('footer',c.footer,root);
})();
