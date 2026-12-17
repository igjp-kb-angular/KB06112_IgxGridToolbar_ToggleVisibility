import { Component, ViewChild } from '@angular/core';
import { IgxGridComponent } from 'igniteui-angular';

import { DATA } from "./customers";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'kb6112-app1';

  @ViewChild("grid1") grid1: IgxGridComponent;

  public data1: any[];
  public show = false;

  constructor() {}

  ngOnInit(): void{
    this.data1 = DATA;
  }

  buttonClick(): void{
    this.show = !this.show;
    this.grid1.reflow();
    this.grid1.markForCheck();
  }
}