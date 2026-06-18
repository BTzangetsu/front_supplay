import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaSidebar } from './media-sidebar';

describe('MediaSidebar', () => {
  let component: MediaSidebar;
  let fixture: ComponentFixture<MediaSidebar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MediaSidebar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MediaSidebar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
