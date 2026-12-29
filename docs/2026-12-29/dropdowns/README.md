# Reader and Studio dropdowns

The shared single-select styles in `src/modules/docs/presentation/ui/docs.css` use a padded menu, a checkmark and a rotating chevron. The subject filter in `reader/library.module.css` aligns its contents on mobile. Browsers without customizable selects and users in forced colors keep the system menu.

Long labels can wrap so the chevron remains visible. At 390px the Studio subject fixture previously needed 220px inside a 169px field. After the change it fit in 169px on two lines.

The Docker build, lint, typecheck and 91 tests passed. Isolated Brave checks covered the reader at 1366px, browsing at 390px, dark and light colors, keyboard selection, Escape and horizontal overflow. The final reader checks had no console errors or failed requests. Studio checks used representative filter markup with the Studio stylesheet and no signed-in account. Other browser engines and physical touch devices remain untested.

To undo wrapping only, restore the single-select sizing rules from 4b622d7. No database changes are involved.
