import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface ShareData {
  title: string;
  description: string;
  url: string;
  imageUrl?: string;
}

export interface SocialPlatform {
  name: string;
  icon: string;
  color: string;
  shareUrl: string;
}

@Component({
  selector: 'app-social-share',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './social-share.component.html',
  styleUrls: ['./social-share.component.scss'],
})
export class SocialShareComponent {
  @Input() shareData: ShareData = {
    title: '',
    description: '',
    url: '',
    imageUrl: '',
  };

  @Input() showTitle: boolean = true;
  @Input() showDescription: boolean = true;
  @Input() compact: boolean = false;

  @Output() shareClicked = new EventEmitter<{
    platform: string;
    data: ShareData;
  }>();

  socialPlatforms: SocialPlatform[] = [
    {
      name: 'Facebook',
      icon: 'fab fa-facebook-f',
      color: '#1877f2',
      shareUrl: 'https://www.facebook.com/sharer/sharer.php',
    },
    {
      name: 'Twitter',
      icon: 'fab fa-twitter',
      color: '#1da1f2',
      shareUrl: 'https://twitter.com/intent/tweet',
    },
    {
      name: 'LinkedIn',
      icon: 'fab fa-linkedin-in',
      color: '#0077b5',
      shareUrl: 'https://www.linkedin.com/sharing/share-offsite',
    },
    {
      name: 'WhatsApp',
      icon: 'fab fa-whatsapp',
      color: '#25d366',
      shareUrl: 'https://wa.me',
    },
    {
      name: 'Email',
      icon: 'fas fa-envelope',
      color: '#ea4335',
      shareUrl: 'mailto:',
    },
    {
      name: 'Copy Link',
      icon: 'fas fa-link',
      color: '#6b7280',
      shareUrl: '',
    },
  ];

  shareOnPlatform(platform: SocialPlatform): void {
    let shareUrl = '';
    let windowFeatures = 'width=600,height=400,scrollbars=yes,resizable=yes';

    switch (platform.name) {
      case 'Facebook':
        shareUrl = `${platform.shareUrl}?u=${encodeURIComponent(
          this.shareData.url
        )}`;
        break;
      case 'Twitter':
        shareUrl = `${platform.shareUrl}?text=${encodeURIComponent(
          this.shareData.title
        )}&url=${encodeURIComponent(this.shareData.url)}`;
        break;
      case 'LinkedIn':
        shareUrl = `${platform.shareUrl}?url=${encodeURIComponent(
          this.shareData.url
        )}&title=${encodeURIComponent(
          this.shareData.title
        )}&summary=${encodeURIComponent(this.shareData.description)}`;
        break;
      case 'WhatsApp':
        shareUrl = `${platform.shareUrl}?text=${encodeURIComponent(
          this.shareData.title + ' ' + this.shareData.url
        )}`;
        break;
      case 'Email':
        shareUrl = `${platform.shareUrl}?subject=${encodeURIComponent(
          this.shareData.title
        )}&body=${encodeURIComponent(
          this.shareData.description + '\n\n' + this.shareData.url
        )}`;
        break;
      case 'Copy Link':
        this.copyToClipboard(this.shareData.url);
        this.shareClicked.emit({
          platform: platform.name,
          data: this.shareData,
        });
        return;
    }

    if (platform.name !== 'Email') {
      window.open(shareUrl, '_blank', windowFeatures);
    } else {
      window.location.href = shareUrl;
    }

    this.shareClicked.emit({ platform: platform.name, data: this.shareData });
  }

  private copyToClipboard(text: string): void {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        console.log('Lien copié dans le presse-papiers');
      });
    } else {
      // Fallback pour les navigateurs plus anciens
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      console.log('Lien copié dans le presse-papiers');
    }
  }

  getShareCount(platform: string): number {
    // Simulation du nombre de partages (à remplacer par une vraie API)
    const randomCounts: { [key: string]: number } = {
      Facebook: Math.floor(Math.random() * 1000),
      Twitter: Math.floor(Math.random() * 500),
      LinkedIn: Math.floor(Math.random() * 200),
      WhatsApp: Math.floor(Math.random() * 300),
      Email: Math.floor(Math.random() * 150),
    };
    return randomCounts[platform] || 0;
  }

  getTotalShares(): number {
    return this.socialPlatforms
      .filter((p) => p.name !== 'Copy Link')
      .reduce((sum, p) => sum + this.getShareCount(p.name), 0);
  }
}
