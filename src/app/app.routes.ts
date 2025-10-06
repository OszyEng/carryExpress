import { Routes } from '@angular/router';
import { CreateOrder } from './create-order/create-order';
import { UpdateOrder } from './update-order/update-order';
import { TrackPackage } from './track-package/track-package';

export const AppRoutes: Routes = [
  { path: '', component: CreateOrder },
  { path: 'create-order', component: CreateOrder },
  { path: 'update-order', component: UpdateOrder },
  { path: 'track-package', component: TrackPackage },
  { path: '**', redirectTo: '' }

];

