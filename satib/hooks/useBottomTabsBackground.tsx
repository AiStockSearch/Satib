import { useEffect } from "react";
import { uiEventBus } from "@/core/events";
import { appBottomTabsRef } from "@/navigation/addons/bottomTabsRef";

export const useBottomTabsBackground = () => {
    useEffect(() => {
      const unsubHide = uiEventBus.on('ui:bottom-tabs:hide', () => {
        appBottomTabsRef.current?.setVisible(false);
      });
      const unsubShow = uiEventBus.on('ui:bottom-tabs:show', () => {
        appBottomTabsRef.current?.setVisible(true);
      });
  
      return () => {
        unsubHide();
        unsubShow();
      };
    }, []);
  }