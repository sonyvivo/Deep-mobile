import { Injectable, inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { filter, map, mergeMap } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class SEOService {
    private titleService = inject(Title);
    private metaService = inject(Meta);
    private router = inject(Router);
    private activatedRoute = inject(ActivatedRoute);

    private readonly siteTitle = 'Deep Mobile Repairing Center';
    private readonly defaultDesc = 'Professional mobile and laptop repair services in Vapi, Gujarat. Specialized in iPhone, Android, and MacBook repairs.';

    init() {
        this.router.events.pipe(
            filter((event) => event instanceof NavigationEnd),
            map(() => this.activatedRoute),
            map((route) => {
                while (route.firstChild) route = route.firstChild;
                return route;
            }),
            filter((route) => route.outlet === 'primary'),
            mergeMap((route) => route.data)
        ).subscribe((event) => {
            this.updateTitle(event['title']);
            this.updateDescription(event['description']);
        });
    }

    updateTitle(title?: string) {
        if (title) {
            this.titleService.setTitle(`${title} | ${this.siteTitle}`);
        } else {
            this.titleService.setTitle(this.siteTitle);
        }
    }

    updateDescription(desc?: string) {
        this.metaService.updateTag({ name: 'description', content: desc || this.defaultDesc });
    }
}
