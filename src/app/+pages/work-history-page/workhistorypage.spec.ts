import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Workhistorypage } from './workhistorypage';

describe('Workhistorypage', () => {
  let component: Workhistorypage;
  let fixture: ComponentFixture<Workhistorypage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Workhistorypage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Workhistorypage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
