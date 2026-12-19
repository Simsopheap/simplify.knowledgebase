import type {ComponentProps, ReactNode} from 'react';
import Content from '@theme-original/DocSidebar/Desktop/Content';
import SearchBar from '@theme/SearchBar';

type Props = ComponentProps<typeof Content>;

// Wraps the guide menu (desktop) to put the search box at its top.
// On guide pages the top-bar search is hidden on desktop (custom.css), so there is one search box on screen.
export default function ContentWrapper(props: Props): ReactNode {
  return (
    <>
      <div className="kb-sidebar-search">
        <SearchBar />
      </div>
      <Content {...props} />
    </>
  );
}
