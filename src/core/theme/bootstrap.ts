import {THEME_COOKIE_NAME} from './theme';

/**
 * اسکریپت inline پیش از اولین paint که ترجیح تم را از cookie می‌خواند،
 * Automatic را با زمان محلی سیستم حل می‌کند و `data-theme` را روی `<html>`
 * قرار می‌دهد. این اسکریپت هیچ انیمیشن انتقالی اضافه نمی‌کند.
 */
export const themeBootstrapScript = `(function(){try{var n=${JSON.stringify(
  THEME_COOKIE_NAME
)};var p="automatic";var c=document.cookie?document.cookie.split(";"):[];for(var i=0;i<c.length;i++){var q=c[i].trim();if(q.indexOf(n+"=")===0){var r=q.slice(n.length+1);try{r=decodeURIComponent(r);}catch(e){}p=r;break;}}if(p!=="morning"&&p!=="afternoon"&&p!=="night"&&p!=="automatic"){p="automatic";}var t=p;if(p==="automatic"){var h=new Date().getHours();t=h>=5&&h<=12?"morning":h>=13&&h<=18?"afternoon":"night";}document.documentElement.setAttribute("data-theme",t);}catch(e){document.documentElement.setAttribute("data-theme","morning");}})();`;
