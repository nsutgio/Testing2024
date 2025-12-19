import {Component, ElementRef, Input, OnInit, ViewChild} from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {
    COMMON_ALL_PAGE_IMPORTS,
    SHARED_PROVIDERS
} from '@/app/shared/providers/shared-providers';

@Component({
  selector: 'app-take-picture-modal',
    imports: [...COMMON_ALL_PAGE_IMPORTS],
    providers: [...SHARED_PROVIDERS],
  templateUrl: './take-picture-modal.component.html',
  styleUrl: './take-picture-modal.component.scss'
})
export class TakePictureModalComponent implements OnInit {

    @Input() title: string = '';
    @Input() message: string = '';

    @ViewChild('video') video!: ElementRef<HTMLVideoElement>;
    @ViewChild('canvas') canvas!: ElementRef<HTMLCanvasElement>;
    capturedImage: string | null = null;
    stream: MediaStream | null = null;

    capturing = false;

    constructor(public activeModal: NgbActiveModal) {}

    ngOnInit(): void {
        this.startCamera();
    }

    async startCamera() {
        this.capturedImage = null;
        this.capturing = true;
        this.stream = await navigator.mediaDevices.getUserMedia(
            {  video: {
                    width: { ideal: 1080 },
                    height: { ideal: 1080 },
                    facingMode: 'user' // or 'environment'
                } }
        );
        this.video.nativeElement.srcObject = this.stream;
        this.video.nativeElement.play();


    }

    capture() {
        const videoEl = this.video.nativeElement;
        const canvasEl = this.canvas.nativeElement;

        canvasEl.width = videoEl.videoWidth;
        canvasEl.height = videoEl.videoHeight;

        const ctx = canvasEl.getContext('2d');
        if (ctx) {
            ctx.drawImage(videoEl, 0, 0, canvasEl.width, canvasEl.height);
            this.capturedImage = canvasEl.toDataURL('image/jpeg'); // Base64 image
        }

        this.capturing = false;
        this.stopCamera();
    }


    stopCamera () {
        this.capturing = false;
        this.stream?.getTracks().forEach(track => track.stop());
    }

    close() {
        this.stopCamera ();
        this.activeModal.dismiss('closed');
    }

    confirmImage() {
        this.stopCamera ();
        this.activeModal.close({
            action: 'select',
            data: this.capturedImage
        });
    }


}
