import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ElementTexte } from './element-texte';

describe('ElementTexte', () => {
  let component: ElementTexte;
  let fixture: ComponentFixture<ElementTexte>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ElementTexte]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ElementTexte);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
