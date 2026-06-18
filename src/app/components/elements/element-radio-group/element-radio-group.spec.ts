import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ElementRadioGroup } from './element-radio-group';

describe('ElementRadioGroup', () => {
  let component: ElementRadioGroup;
  let fixture: ComponentFixture<ElementRadioGroup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ElementRadioGroup]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ElementRadioGroup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
