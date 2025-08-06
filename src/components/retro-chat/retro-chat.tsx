import { IconArrowRight } from "@tabler/icons-react";
import Noise from "../noise/noise";
import TargetCursor from "../target-cursor/target-cursor";

export const RetroChat = () => {
  return (
    <div className="w-full h-full border-2 border-green-700 bg-green-950/70 relative overflow-hidden">
      <TargetCursor spinDuration={7} />
      <div className="relative w-full h-[calc(100%-44px)] overflow-hidden">
        <Noise patternAlpha={25} />

        <div
          className={
            "w-full h-full p-4 text-green-600 retro-text overflow-y-scroll [&::-webkit-scrollbar]:w-2 dark:[&::-webkit-scrollbar-thumb]:bg-green-700"
          }
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur
          eget laoreet tellus. Sed vulputate semper ipsum, ac aliquet odio
          scelerisque sit amet. Nunc maximus ornare odio, quis pellentesque nisi
          gravida eu. Duis augue erat, dignissim malesuada egestas at, laoreet
          sed magna. Phasellus mattis tortor dui, at porttitor lectus ornare
          pulvinar. Nam vitae viverra ligula. Suspendisse ultrices, ligula sed
          ultricies posuere, lectus mauris porta purus, porta finibus est felis
          vitae dolor. Integer tempor venenatis purus, vitae vehicula turpis
          varius sed. Nulla id nulla sed libero vestibulum finibus. Nam erat
          risus, accumsan convallis lobortis eu, vulputate non nibh. Nullam
          vitae mauris elit. Aenean in felis tristique, porta nisi vel,
          pellentesque lectus. Donec sit amet sapien eu felis condimentum
          lobortis vel eu dui. Fusce ut iaculis massa, sagittis sagittis ex.
          Nulla facilisi. Nunc non justo velit. Duis posuere, enim in consequat
          lacinia, metus justo dignissim felis, ac tincidunt metus diam in
          metus. Morbi imperdiet lorem tortor, ut eleifend magna dapibus in.
          Nulla justo quam, dictum euismod tellus nec, mattis ultrices augue.
          Curabitur a laoreet dolor, eu imperdiet dui. Donec facilisis ligula
          nec dictum suscipit. In varius quam id hendrerit rutrum. Aenean
          pretium posuere erat nec lacinia. Sed rhoncus, urna nec sodales
          efficitur, ligula lectus scelerisque sapien, a bibendum elit sem nec
          dui. Donec rhoncus erat justo, tincidunt auctor eros ullamcorper
          consectetur. Nulla gravida, turpis et luctus fringilla, orci lectus
          ornare nunc, in semper quam tellus in erat. Nunc bibendum ligula et
          ipsum gravida imperdiet. Maecenas hendrerit nisl eu lectus viverra
          tempus a vitae diam. Maecenas commodo turpis et augue placerat, ac
          tempor risus dignissim. Vivamus suscipit arcu eget elementum
          tristique. Etiam elit dui, scelerisque et luctus sed, aliquet ut
          mauris. Sed luctus ligula nec pretium feugiat. Proin non dui arcu.
          Donec consequat tristique malesuada. Duis pharetra ante elit.
          Suspendisse potenti. Integer laoreet ultricies sapien nec aliquet.
          Proin vitae mollis mi. Nulla hendrerit at eros vitae imperdiet.
          Praesent suscipit tempus dolor, eleifend interdum mi finibus in. Donec
          eleifend, tellus vestibulum elementum interdum, mauris metus luctus
          purus, sit amet tincidunt eros risus in dui. Donec id gravida ligula,
          id pellentesque libero. Vivamus id vestibulum leo. Vestibulum ante
          ipsum primis in faucibus orci luctus et ultrices posuere cubilia
          curae; Morbi odio ligula, mattis sed ornare quis, dignissim ut quam.
          Integer placerat nisl tellus, non pulvinar sapien efficitur eget.
          Vivamus ac diam vel erat vestibulum molestie. Sed porttitor
          ullamcorper ex, quis venenatis leo pharetra ac. Proin molestie
          bibendum elit, id volutpat lorem aliquam eget. Etiam porttitor
          ullamcorper metus id maximus. Nam vulputate condimentum tempor.
          Suspendisse non mattis mauris, ac ultricies tortor. Pellentesque
          habitant morbi tristique senectus et netus et malesuada fames ac
          turpis egestas. Vestibulum commodo mattis nulla vitae consectetur.
          Fusce vitae nulla id sapien molestie mollis. Phasellus sollicitudin,
          augue tincidunt pellentesque ultricies, tortor neque ullamcorper
          neque, vel efficitur enim eros ut enim. Praesent et risus non nisi
          convallis blandit in eget enim. Curabitur pulvinar pulvinar dignissim.
          Donec finibus nunc ac nunc tincidunt, eu maximus purus rhoncus.
        </div>
      </div>
      <div className="w-full h-[44px] border-t-2 border-green-700 flex gap-2">
        <input
          type="text"
          placeholder="Message..."
          className="text-green-600 w-full h-full px-3 bg-transparent border-none outline-none border-r-2 border-green-700 relative cursor-target"
        />
        <button className="bg-green-700 text-white px-3 py-2 w-[44px] cursor-target">
          <IconArrowRight />
        </button>
      </div>
    </div>
  );
};
