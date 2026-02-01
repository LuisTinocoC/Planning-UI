import { Routes } from "@angular/router";
import { UserComponent } from "./user/user.component";
import { NONE_TYPE } from "@angular/compiler";

export const USER_ROUTES: Routes = [
  {
    path: '',
    component: UserComponent,
    // children: [
    //   {
    //     path: 'working',
    //   }
    // ]
  }
]