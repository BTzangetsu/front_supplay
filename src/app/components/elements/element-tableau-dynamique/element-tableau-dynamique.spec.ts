import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ElementTableauDynamique } from './element-tableau-dynamique';

describe('ElementTableauDynamique', () => {
  let component: ElementTableauDynamique;
  let fixture: ComponentFixture<ElementTableauDynamique>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ElementTableauDynamique]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ElementTableauDynamique);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
