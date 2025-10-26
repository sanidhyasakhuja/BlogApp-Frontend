import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewPostCategoriesComponent } from './view-post-categories.component';

describe('ViewPostCategoriesComponent', () => {
  let component: ViewPostCategoriesComponent;
  let fixture: ComponentFixture<ViewPostCategoriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewPostCategoriesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewPostCategoriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
