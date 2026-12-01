export function retargetRetiredPalaceLinks(html) {
  return html
    .replace(/<a\b([^>]*?)href="(?:https:\/\/4ohi\.com\/|\.{0,2}\/)?palace-play\.html(?:[?#][^"]*)?"([^>]*)>[\s\S]*?<\/a>/gi,
      (_,before,after)=>'<a'+before+'href="palace-leaderboard.html"'+after+'>Palace leaderboard</a>')
    .replaceAll('The complete Palace browser game stores its progress and sound/motion choices only on this device.', 'If you used the retired Palace demo, its old progress and preferences may still be stored on this device.');
}
