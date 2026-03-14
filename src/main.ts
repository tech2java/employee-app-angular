import { platformBrowser } from '@angular/platform-browser';
import { AppMainModule } from './app/Home/app-HomeModule';

platformBrowser().bootstrapModule(AppMainModule, {
  
})
  .catch(err => console.error(err));
