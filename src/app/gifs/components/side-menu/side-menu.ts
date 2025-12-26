import { Component } from '@angular/core';
import { SideMenuOptions } from '../gifs-side-menu-options/gifs-side-menu-options';
import { SideMenuHeader } from '../gifs-side-menu-header/gifs-side-menu-header';

@Component({
  selector: 'gifs-side-menu',
  imports: [SideMenuOptions, SideMenuHeader],
  templateUrl: './side-menu.html',
})
export class SideMenuComponent {}
