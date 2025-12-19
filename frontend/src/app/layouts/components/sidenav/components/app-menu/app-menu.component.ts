import {Component, inject, OnInit, TemplateRef, ViewChild} from '@angular/core';
import {MenuItemType} from '@/app/types/layout';
import {CommonModule} from '@angular/common';
import {NgIcon} from '@ng-icons/core';
import {NgbCollapse} from '@ng-bootstrap/ng-bootstrap';
import {NavigationEnd, Router, RouterLink} from '@angular/router';
import {filter} from 'rxjs';
import {scrollToElement} from '@/app/utils/layout-utils';
import {menuItems} from '@layouts/components/data';
import {LayoutStoreService} from '@core/services/layout-store.service';
import {AuthService} from '@/app/pages/auth/auth.service';

@Component({
    selector: 'app-menu',
    imports: [CommonModule, NgIcon, NgbCollapse, RouterLink],
    templateUrl: './app-menu.component.html'
})
export class AppMenuComponent implements OnInit {

    router = inject(Router)
    layout = inject(LayoutStoreService)
    authService = inject(AuthService);

    @ViewChild('MenuItemWithChildren', {static: true})
    menuItemWithChildren!: TemplateRef<{ item: any }>;

    @ViewChild('MenuItem', {static: true})
    menuItem!: TemplateRef<{ item: any }>;

    // menuItems = menuItems;

    menuItems: any;

    ngOnInit(): void {
   /*     this.authService.loadMenus().subscribe({
            next: (data: any) => {
                this.menuItems = data;
                console.log(data);
            },
            error: (error) => {
                console.error('Error loading menus:', error);
            }
        });*/
        this.menuItems = [];
        this.populateMenus(this.authService.getUser().menus);

        console.log(this.menuItems);
        this.router.events
            .pipe(filter(event => event instanceof NavigationEnd))
            .subscribe(() => {
                this.expandActivePaths(this.menuItems);
                setTimeout(() => this.scrollToActiveLink(), 50);
            });

        this.expandActivePaths(this.menuItems);
        setTimeout(() => this.scrollToActiveLink(), 100);
    }

    populateMenus(menus: any[]) {
        menus
            .filter(menu => menu.sequence != null)
            .sort((a, b) => a.sequence - b.sequence)
            .forEach((menu: any) => {
                if (menu.parentMenu == null) {
                    menu['children'] = [];
                    this.populateSubMenus(menu, menus);
                    if (!this.isItemInMenu(menu)) {
                        this.menuItems.push(menu);
                    }
                }
            });
    }

    populateSubMenus(menu: any, menus: any[]) {
        menus
            .filter(children =>
                children.parentMenu != null &&
                children.parentMenu.id == menu.id &&
                children.sequence !== null
            )
            .sort((a, b) => a.sequence - b.sequence)
            .forEach((children: any) => {
                if (!menu.children) {
                    menu['children'] = [];
                }
                menu.children.push(children);
                this.populateSubMenus(children, menus);
            });
    }

    isItemInMenu(item: any): boolean {
        for (let x = 0; x < this.menuItems.length; x++) {
            let menu = this.menuItems[x];
            if (item.id == menu.id) {
                return true;
            }
        }
        return false;
    }

    hasSubMenu(item: any): boolean {
        return item.children?.length > 0;
    }

    expandActivePaths(items: any[]) {
        for (const item of items) {
            if (this.hasSubMenu(item)) {
                item.isCollapsed = !this.isChildActive(item);
                this.expandActivePaths(item.children || []);
            }
        }
    }

    isChildActive(item: any): boolean {
        if (item.url && this.router.url === item.url) return true;
        if (!item.children) return false;
        return item.children.some((child: MenuItemType) => this.isChildActive(child));
    }

    isActive(item: any): boolean {
        return this.router.url === item.url;
    }

    scrollToActiveLink(): void {
        const activeItem = document.querySelector('[data-active-link="true"]') as HTMLElement;
        const scrollContainer = document.querySelector("#sidenav .simplebar-content-wrapper") as HTMLElement;

        if (activeItem && scrollContainer) {
            const containerRect = scrollContainer.getBoundingClientRect();
            const itemRect = activeItem.getBoundingClientRect();

            const offset = itemRect.top - containerRect.top - window.innerHeight * 0.4;

            scrollToElement(scrollContainer, scrollContainer.scrollTop + offset, 500);
        }
    }

    hideBackDrop(url: string): void {
        if (this.layout.sidenavSize === 'offcanvas' && this.router.url !== url) {
            this.layout.hideBackdrop();
        }
    }
}
