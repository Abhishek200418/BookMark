import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { Component } from '@angular/core';
import { AddBookMark } from './components/add-book-mark/add-book-mark';
import { BookmarkList } from './components/bookmark-list/bookmark-list';
import { BookmarkCard } from './components/bookmark-card/bookmark-card';

export const routes: Routes = [
   {path:"",component:Dashboard},
   {path:"addbookmark",component:AddBookMark},
   {path:"getbookmarkList",component:BookmarkList},
   {path:"search",component:BookmarkCard}
];
