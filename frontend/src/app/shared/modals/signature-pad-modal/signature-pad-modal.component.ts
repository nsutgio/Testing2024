import {Component, ElementRef, HostListener, Input, OnInit, ViewChild} from '@angular/core';
import {NgbActiveModal} from '@ng-bootstrap/ng-bootstrap';
import {SHARED_PROVIDERS} from '@/app/shared/providers/shared-providers';
import SignaturePad from 'signature_pad';

@Component({
    selector: 'app-signature-pad-modal',
    providers: [...SHARED_PROVIDERS],
    templateUrl: './signature-pad-modal.component.html',
    styleUrl: './signature-pad-modal.component.scss'
})
export class SignaturePadModalComponent implements OnInit  {

    @Input() title: string = '';
    @Input() message: string = '';
    @ViewChild('canvas', { static: true }) canvas!: ElementRef<HTMLCanvasElement>;
    private signaturePad!: SignaturePad;

    constructor(public activeModal: NgbActiveModal) {}
    ngOnInit(): void {
        this.resizeCanvas();


        this.signaturePad = new SignaturePad(this.canvas.nativeElement, {
            minWidth: 1,
            maxWidth: 3,
            penColor: 'black',
            backgroundColor: 'rgba(255,255,255,0)',
        });
    }

    @HostListener('window:resize')
    resizeCanvas(): void {
        const canvas = this.canvas.nativeElement;
        const ratio = Math.max(window.devicePixelRatio || 1, 1);


        canvas.width = canvas.offsetWidth * ratio;
        canvas.height = canvas.offsetHeight * ratio;
        canvas.getContext('2d')?.scale(ratio, ratio);
    }


    clear(): void {
        this.signaturePad.clear();
    }


    isEmpty(): boolean {
        return this.signaturePad.isEmpty();
    }


    save(): string | null {
        if (this.signaturePad.isEmpty()) {
            alert('Please provide a signature first');
            return null;
        }


        return this.signaturePad.toDataURL('image/png');
    }

    close() {
        this.activeModal.dismiss('closed');
    }

    confirmSignature() {
        if (this.signaturePad.isEmpty()) {
            alert('Please provide a signature first');
        } else {
            this.activeModal.close({
                action: 'select',
                data: this.signaturePad.toDataURL('image/png')
            });
        }
    }

    @HostListener('window:keydown', ['$event'])
    handleKeyDown(event: KeyboardEvent): void {
        if (event.key === 'Backspace') {
            event.preventDefault(); // prevent browser back navigation
            this.clear();
        }
    }
}
