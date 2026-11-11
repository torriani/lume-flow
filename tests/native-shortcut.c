#include <assert.h>
#include "../native/lume-shortcut.h"
int main(void){
 assert(lumeShouldLatch(true,true,false)); // Fn stripped from Space event
 assert(lumeShouldLatch(true,true,true));
 assert(lumeShouldLatch(true,false,true));
 assert(!lumeShouldLatch(true,false,false)); // ordinary Space
 assert(!lumeShouldLatch(false,true,true)); // disabled shortcut
 bool captured=false;
 for(int i=0;i<3;i++) { // repeated dictations must consume both edges
   assert(lumeConsumeFn(true,true,&captured));
   assert(lumeConsumeFn(true,false,&captured));
 }
 assert(!lumeConsumeFn(false,true,&captured));
 assert(!lumeConsumeFn(false,false,&captured));
 assert(lumeConsumeFn(true,true,&captured));
 assert(lumeConsumeFn(false,false,&captured)); // paused mid-press
 assert(!lumeConsumeFn(false,false,&captured));
 return 0;
}
