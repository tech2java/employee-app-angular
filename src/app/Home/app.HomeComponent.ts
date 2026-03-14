import { Component, signal } from '@angular/core';
import { BaseLogger } from '../Utility/app.Logger';

@Component({
  templateUrl: './app.HomeView.html',
  standalone: false,
})
export class HomeComponent {
  
  LogObj: BaseLogger;
  constructor(_logger: BaseLogger){
    this.LogObj = _logger;
    this.LogObj.Log();
  }

}
