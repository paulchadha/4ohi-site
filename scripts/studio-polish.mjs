const skipped=/^(?:\/|\/index\.html|\/palace\.html|\/play\/)$/;
export function withStudioPolish(html){
 if(!html.includes('<main id="main">')||html.includes('data-route-target=')||html.includes('http-equiv="refresh"')||html.includes('data-studio-polish='))return html;
 const canonical=html.match(/<link rel="canonical" href="https:\/\/4ohi\.com([^"]*)"/)?.[1];
 if(canonical===undefined||skipped.test(canonical))return html;
 const main=html.slice(html.indexOf('<main id="main">'));
 let kind='info';
 if(canonical.startsWith('/news')||/workbench-article|workbench-listing/.test(main.slice(0,200)))kind='news';
 else if(/leaderboards?\.html$/.test(canonical))kind='board';
 else if(/^\/(?:games|lifestyle-apps)\.html$/.test(canonical))kind='catalog';
 else if(/<(?:article|section)[^>]+class="(?:production-detail|card-game-story|tt-hero|tabletop-preview|expansion-hero|app-product-hero|gildenspire-|gl-hero|gloze-story|pa-page|reel-fun-story|sling-product|evil-doom|doom-)/.test(main.slice(0,2200))||canonical.startsWith('/games/'))kind='product';
 return html.replace(/<body(?=[\s>])/,'<body data-studio-polish="'+kind+'"')
  .replace('</head>','  <link rel="stylesheet" href="assets/studio-polish.css">\n'+(kind==='board'?'  <link rel="stylesheet" href="assets/leaderboards-light.css">\n':'')+'</head>');
}
