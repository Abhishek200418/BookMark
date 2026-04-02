import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddBookMark } from './add-book-mark';

describe('AddBookMark', () => {
  let component: AddBookMark;
  let fixture: ComponentFixture<AddBookMark>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddBookMark],
    }).compileComponents();

    fixture = TestBed.createComponent(AddBookMark);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
