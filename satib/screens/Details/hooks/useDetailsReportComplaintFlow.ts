import { useCallback, useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { useMutation } from '@tanstack/react-query';

import type { ReviewReportPayload, ReviewReportReasonItem } from '@/components/Modal';
import { complaintsApi } from '@/api/complaints';

import { buildListingComplaintBody } from '../utils/listingReportComplaint';

const MODAL_TRANSITION_DELAY_MS = 180;

export type UseDetailsReportComplaintFlowCopy = {
  fallbackError: string;
  noReasonsError: string;
  reasonsHeaderPrefix: string;
};

export type UseDetailsReportComplaintFlowResult = {
  listingReportReasons: ReviewReportReasonItem[];
  state: {
    reportModalVisible: boolean;
    reportFormVisible: boolean;
    reportSuccessVisible: boolean;
    reportErrorVisible: boolean;
    reportErrorMessage: string;
    reportReasonIds: string[];
    reportComment: string;
  };
  actions: {
    setReportModalVisible: (v: boolean) => void;
    setReportFormVisible: (v: boolean) => void;
    setReportSuccessVisible: (v: boolean) => void;
    setReportErrorVisible: (v: boolean) => void;
    setReportErrorMessage: (v: string) => void;
    setReportReasonIds: (v: string[]) => void;
    setReportComment: (v: string) => void;
    onPressReport: () => void;
    queueNextModal: (openNext: () => void) => void;
  };
  reportComplaintMutation: ReturnType<typeof useMutation>;
};

export function useDetailsReportComplaintFlow(
  itemId: string,
  listingReportReasons: ReviewReportReasonItem[],
  copy: UseDetailsReportComplaintFlowCopy
): UseDetailsReportComplaintFlowResult {
  const reasonsRef = useRef(listingReportReasons);
  reasonsRef.current = listingReportReasons;
  const copyRef = useRef(copy);
  copyRef.current = copy;

  const [reportModalVisible, setReportModalVisible] = useState(false);
  const [reportFormVisible, setReportFormVisible] = useState(false);
  const [reportSuccessVisible, setReportSuccessVisible] = useState(false);
  const [reportErrorVisible, setReportErrorVisible] = useState(false);
  const [reportErrorMessage, setReportErrorMessage] = useState('');
  const [reportReasonIds, setReportReasonIds] = useState<string[]>([]);
  const [reportComment, setReportComment] = useState('');
  const modalTransitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (!modalTransitionTimerRef.current) return;
      clearTimeout(modalTransitionTimerRef.current);
      modalTransitionTimerRef.current = null;
    };
  }, []);

  const queueNextModal = useCallback((openNext: () => void) => {
    if (modalTransitionTimerRef.current) {
      clearTimeout(modalTransitionTimerRef.current);
      modalTransitionTimerRef.current = null;
    }
    modalTransitionTimerRef.current = setTimeout(() => {
      openNext();
      modalTransitionTimerRef.current = null;
    }, MODAL_TRANSITION_DELAY_MS);
  }, []);

  const reportComplaintMutation = useMutation({
    mutationFn: (payload: ReviewReportPayload) => {
      if (payload.reasons.length === 0) {
        return Promise.reject(new Error(copyRef.current.noReasonsError));
      }
      return complaintsApi.createComplaint(
        buildListingComplaintBody(itemId, payload, reasonsRef.current, {
          reasonsHeaderPrefix: copyRef.current.reasonsHeaderPrefix,
        })
      );
    },
    onSuccess: () => {
      setReportFormVisible(false);
      setReportReasonIds([]);
      setReportComment('');
      queueNextModal(() => setReportSuccessVisible(true));
    },
    onError: (err: unknown) => {
      setReportFormVisible(false);
      let message = copyRef.current.fallbackError;
      if (axios.isAxiosError(err)) {
        const data = err.response?.data as { message?: string } | undefined;
        if (data && typeof data.message === 'string' && data.message.trim().length > 0) {
          message = data.message.trim();
        } else if (typeof err.message === 'string' && err.message.length > 0 && !err.message.startsWith('Request failed')) {
          message = err.message;
        }
      } else if (err instanceof Error && err.message.length > 0) {
        message = err.message;
      }
      setReportErrorMessage(message);
      setReportErrorVisible(true);
    },
  });

  const onPressReport = useCallback(() => {
    setReportModalVisible(true);
  }, []);

  return {
    listingReportReasons,
    reportComplaintMutation,
    state: {
      reportModalVisible,
      reportFormVisible,
      reportSuccessVisible,
      reportErrorVisible,
      reportErrorMessage,
      reportReasonIds,
      reportComment,
    },
    actions: {
      setReportModalVisible,
      setReportFormVisible,
      setReportSuccessVisible,
      setReportErrorVisible,
      setReportErrorMessage,
      setReportReasonIds,
      setReportComment,
      onPressReport,
      queueNextModal,
    },
  };
}
