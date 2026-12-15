import { ReactiveFormsModule } from '@angular/forms';
import { TestBed, waitForAsync } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [
        AppComponent
      ],
    }).compileComponents();
  }));

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'Epictenet'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('Epictenet');
  });

  it('renders masked password inputs without disclosing invalid values', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const controls = fixture.componentInstance.epicteNetForm.controls;
    const log = spyOn(console, 'log');
    controls.password.setValue('weak');
    controls.reapeatPassword.setValue('mismatch');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('input[type=password]').length).toBe(2);
    expect(controls.password.errors).toEqual({ passwordStrength: true });
    expect(controls.reapeatPassword.errors).toEqual({ checkPassword: true });
    expect(log).not.toHaveBeenCalled();
  });
});
