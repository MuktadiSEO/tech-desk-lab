"""Internal links added to older guides when a new guide goes live. add(root, slug)"""
import os
G=lambda s:f'(/guides/{s})'
L={
'chairs-now':[('ergonomic-chair-buying-guide','Fit matters more than the label',"Shopping for a specific fit? See our picks for [shorter people](/guides/best-office-chair-for-short-person), [big and tall users](/guides/best-big-and-tall-office-chair) and [budgets under $200](/guides/best-office-chair-under-200).")],
'best-walking-pad-for-standing-desk':[('standing-desk-buying-guide','Use it well',"Want to walk while you work? Our guide to [walking pads for standing desks](/guides/best-walking-pad-for-standing-desk) covers belt size and the extra desk height you need."),('ergonomic-desk-setup-guide','Change position often',"A slow [walking pad](/guides/best-walking-pad-for-standing-desk) is another way to break up long hours of sitting.")],
'best-monitor-arm':[('home-office-monitor-buying-guide','Stand, adjustment and mounting',"If the stand does not go high enough, compare [monitor arms](/guides/best-monitor-arm) by the weight they can hold."),('ergonomic-desk-setup-guide','Screen position',"A [monitor arm](/guides/best-monitor-arm) makes this easier when the stand only tilts.")],
'best-docking-station-for-dual-monitors':[('usb-c-hub-and-dock-guide','Hub or dock?',"Running two screens? Compare [docking stations for dual monitors](/guides/best-docking-station-for-dual-monitors)."),('ultrawide-vs-dual-monitors','Connections and compatibility',"For two monitors on one laptop cable, see our [dual monitor docking stations](/guides/best-docking-station-for-dual-monitors).")],
'best-portable-monitor-for-laptop':[('laptop-stand-buying-guide','Pair it with the right tools',"If you work away from your desk, a [portable monitor](/guides/best-portable-monitor-for-laptop) adds a second screen that fits in a laptop bag.")],
'best-standing-desk-converter':[('standing-desk-buying-guide','Features worth paying for',"Happy with the desk you have? A [standing desk converter](/guides/best-standing-desk-converter) sits on top of it.")],
'best-34-inch-ultrawide-monitor':[('ultrawide-vs-dual-monitors','Which should you choose?',"Decided on one wide screen? See our [34-inch ultrawide monitor picks](/guides/best-34-inch-ultrawide-monitor)."),('home-office-monitor-buying-guide','Size and resolution: the sharpness trade-off',"For extra width, compare [34-inch ultrawide monitors](/guides/best-34-inch-ultrawide-monitor).")],
'best-l-shaped-standing-desk':[('standing-desk-buying-guide','Desk top size and depth',"Have an empty corner? Compare [L-shaped standing desks](/guides/best-l-shaped-standing-desk)."),('best-standing-desk-with-drawers','Size: 48, 55 or 60 inches?',"Need more surface than 60 inches? An [L-shaped standing desk](/guides/best-l-shaped-standing-desk) uses the corner.")],
'best-27-inch-4k-monitor':[('home-office-monitor-buying-guide','Size and resolution: the sharpness trade-off',"If sharp text matters most, see our [27-inch 4K monitor picks](/guides/best-27-inch-4k-monitor)."),('best-monitor-under-200','When to spend more',"The next step up is a [27-inch 4K monitor](/guides/best-27-inch-4k-monitor).")],
'best-vertical-mouse':[('ergonomic-desk-setup-guide','Keyboard and mouse',"If twisting your forearm bothers you, a [vertical mouse](/guides/best-vertical-mouse) keeps your hand in a handshake position.")],
'best-monitor-riser':[('ergonomic-desk-setup-guide','Screen position',"Only need a few inches? A [monitor riser](/guides/best-monitor-riser) is the simplest fix."),('laptop-stand-buying-guide','Height and angle',"Raising a separate screen instead? See our [monitor risers](/guides/best-monitor-riser).")],
'best-office-chair-with-footrest':[('best-gaming-chairs','Gaming chair or office chair?',"Want to put your feet up between tasks? Compare [office chairs with a footrest](/guides/best-office-chair-with-footrest)."),('ergonomic-chair-buying-guide','Adjustments that actually help',"A footrest is useful for breaks, not for typing. See our [chairs with a footrest](/guides/best-office-chair-with-footrest).")],
'best-usb-c-hub-for-macbook-pro':[('usb-c-hub-and-dock-guide','Hub or dock?',"Using a Mac? See our [USB-C hubs for MacBook Pro](/guides/best-usb-c-hub-for-macbook-pro).")],
'best-monitor-light-bar':[('ergonomic-desk-setup-guide','Light and breaks',"Short on desk space? A [monitor light bar](/guides/best-monitor-light-bar) lights the desk without shining on the screen.")],
'best-webcam-for-zoom':[('webcam-and-lighting-guide','Do you need a new webcam?',"Ready to compare models? See our [webcams for Zoom meetings](/guides/best-webcam-for-zoom).")],
'best-office-chair-for-back-pain':[('ergonomic-chair-buying-guide','Adjustments that actually help',"If your back hurts at your desk, start with our guide to [office chairs for back pain](/guides/best-office-chair-for-back-pain)."),('ergonomic-desk-setup-guide','Chair and desk',"Does your back still ache? See what to look for in an [office chair for back pain](/guides/best-office-chair-for-back-pain).")],
'best-ergonomic-keyboard':[('mechanical-keyboards-for-work','Keep your wrists relaxed',"Want a different shape? Compare [ergonomic keyboards](/guides/best-ergonomic-keyboard) from a gentle curve to a full split.")],
'best-monitor-for-macbook-pro':[('home-office-monitor-buying-guide','Ports and connections',"On a Mac? See the best [monitors for MacBook Pro](/guides/best-monitor-for-macbook-pro)."),('laptop-stand-buying-guide','Pair it with the right tools',"MacBook users can also compare [monitors for MacBook Pro](/guides/best-monitor-for-macbook-pro).")],
'best-office-chair-for-long-hours':[('best-office-chair-under-200','When to spend more',"Sitting all day? Compare [office chairs for long hours](/guides/best-office-chair-for-long-hours).")],
'best-ergonomic-mouse':[('ergonomic-desk-setup-guide','Keyboard and mouse',"Not sure which shape you need? Compare vertical, trackball and curved models in our [ergonomic mouse guide](/guides/best-ergonomic-mouse)."),('best-vertical-mouse','When a vertical mouse is not the answer',"Short of desk space? A trackball may suit you better. See our [ergonomic mouse picks by shape](/guides/best-ergonomic-mouse).")],
'best-keyboard-for-typing':[('mechanical-keyboards-for-work','Switch feel and sound',"Type all day and want something quiet? See our [keyboards for typing](/guides/best-keyboard-for-typing), including slim scissor boards.")],
'best-desk-for-small-spaces':[('home-office-setup','Decide what to buy first',"Working in a bedroom or studio? Start with a [desk for small spaces](/guides/best-desk-for-small-spaces)."),('standing-desk-buying-guide','Desk top size and depth',"Short on room? Compare [compact desks for small spaces](/guides/best-desk-for-small-spaces).")],
}
def add(root,slug):
    for f,h,s in L.get(slug,[]):
        p=f'{root}/src/content/guides/{f}.md';t=open(p).read()
        if s in t: continue
        i=t.find(f'\n## {h}\n')
        if i<0: print('NO HEADING',f,h); continue
        j=t.find('\n## ',i+5); j=len(t) if j<0 else j
        t=t[:j].rstrip()+'\n\n'+s+'\n'+t[j:]
        open(p,'w').write(t);print('  link',f,'->',slug)
