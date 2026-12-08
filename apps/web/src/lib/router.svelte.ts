export enum PageState {
  Home,
  Chat,
}

export const router = $state({ page: PageState.Home });
